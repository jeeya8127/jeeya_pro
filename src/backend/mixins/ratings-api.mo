import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import RatingTypes "../types/ratings";
import RatingsLib "../lib/ratings";
import PurchasesLib "../lib/purchases";
import SecurityLib "../lib/security";

mixin (
  accessControlState : AccessControl.AccessControlState,
  ratingsState : RatingsLib.State,
  purchasesState : PurchasesLib.State,
  securityState : SecurityLib.State,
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
    RatingsLib.createRating(ratingsState, purchasesState, caller, input);
  };

  public query func getRatingsForNote(noteId : Common.NoteId) : async [RatingTypes.RatingPublic] {
    RatingsLib.getRatingsByNote(ratingsState, noteId);
  };

  public query func getAverageRating(noteId : Common.NoteId) : async ?Nat {
    RatingsLib.getAverageRating(ratingsState, noteId);
  };
};
