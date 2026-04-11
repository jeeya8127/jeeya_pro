import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import RatingTypes "../types/ratings";
import RatingsLib "../lib/ratings";
import PurchasesLib "../lib/purchases";
import SecurityLib "../lib/security";
import DisputesLib "../lib/disputes-reputation-alerts";
import PreviewAILib "../lib/preview-ai-razorpay";

mixin (
  accessControlState : AccessControl.AccessControlState,
  ratingsState : RatingsLib.State,
  purchasesState : PurchasesLib.State,
  securityState : SecurityLib.State,
  disputesState : DisputesLib.State,
  parState : PreviewAILib.State,
) {
  public shared ({ caller }) func createRating(input : RatingTypes.CreateRatingInput) : async RatingTypes.RatingPublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentication required");
    };
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to leave a rating");
    };
    if (not SecurityLib.checkRateLimit(securityState, caller)) {
      Runtime.trap("Rate limit exceeded: too many review submissions. Please wait before trying again.");
    };
    let result = RatingsLib.createRating(ratingsState, purchasesState, caller, input);
    // Update seller reputation and trust score after each rating
    switch (purchasesState.notes.get(input.noteId)) {
      case (?note) {
        DisputesLib.updateReputationRating(disputesState, note.sellerId, input.score.toFloat());
        PreviewAILib.recalcTrustScore(parState, disputesState.sellerReputations, note.sellerId, Time.now());
      };
      case null {};
    };
    result;
  };

  public query func getRatingsForNote(noteId : Common.NoteId) : async [RatingTypes.RatingPublic] {
    RatingsLib.getRatingsByNote(ratingsState, noteId);
  };

  public query func getAverageRating(noteId : Common.NoteId) : async ?Nat {
    RatingsLib.getAverageRating(ratingsState, noteId);
  };
};
