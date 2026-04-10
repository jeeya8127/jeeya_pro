import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import RatingTypes "../types/ratings";
import PurchasesLib "purchases";

module {
  public type State = {
    ratings : List.List<RatingTypes.Rating>;
    var nextRatingId : RatingTypes.RatingId;
  };

  public func createRating(
    state : State,
    purchasesState : PurchasesLib.State,
    raterId : Common.UserId,
    input : RatingTypes.CreateRatingInput,
  ) : RatingTypes.RatingPublic {
    // Validate score range (1-5)
    if (input.score < 1 or input.score > 5) {
      Runtime.trap("Score must be between 1 and 5");
    };

    // Sellers cannot rate their own notes
    switch (purchasesState.notes.get(input.noteId)) {
      case (?note) {
        if (note.sellerId == raterId) {
          Runtime.trap("Sellers cannot rate their own notes");
        };
      };
      case null { Runtime.trap("Note not found") };
    };

    // Only purchased buyers can leave ratings
    if (not PurchasesLib.canViewNote(purchasesState, raterId, input.noteId)) {
      Runtime.trap("Only buyers who purchased this note can leave a rating");
    };

    // Prevent duplicate ratings
    let alreadyRated = state.ratings.find(func(r : RatingTypes.Rating) : Bool {
      r.raterId == raterId and r.noteId == input.noteId
    });
    if (alreadyRated != null) {
      Runtime.trap("You have already rated this note");
    };

    let id = state.nextRatingId;
    state.nextRatingId += 1;

    let rating : RatingTypes.Rating = {
      id;
      noteId = input.noteId;
      raterId;
      score = input.score;
      review = input.review;
      createdAt = Time.now();
    };
    state.ratings.add(rating);

    { id = rating.id; noteId = rating.noteId; raterId = rating.raterId; score = rating.score; review = rating.review; createdAt = rating.createdAt };
  };

  public func getRatingsByNote(state : State, noteId : Common.NoteId) : [RatingTypes.RatingPublic] {
    state.ratings.filter(func(r : RatingTypes.Rating) : Bool {
      r.noteId == noteId
    }).map<RatingTypes.Rating, RatingTypes.RatingPublic>(func(r) {
      { id = r.id; noteId = r.noteId; raterId = r.raterId; score = r.score; review = r.review; createdAt = r.createdAt }
    }).toArray();
  };

  public func getAverageRating(state : State, noteId : Common.NoteId) : ?Nat {
    let noteRatings = state.ratings.filter(func(r : RatingTypes.Rating) : Bool {
      r.noteId == noteId
    });
    let size = noteRatings.size();
    if (size == 0) return null;
    let total = noteRatings.foldLeft(0, func(acc : Nat, r : RatingTypes.Rating) : Nat {
      acc + r.score
    });
    ?(total / size);
  };

  public func hasUserRated(state : State, userId : Common.UserId, noteId : Common.NoteId) : Bool {
    state.ratings.find(func(r : RatingTypes.Rating) : Bool {
      r.raterId == userId and r.noteId == noteId
    }) != null;
  };
};
