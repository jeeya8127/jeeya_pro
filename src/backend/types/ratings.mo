import Common "common";

module {
  public type RatingId = Nat;

  public type Rating = {
    id : RatingId;
    noteId : Common.NoteId;
    raterId : Common.UserId;
    score : Nat;
    review : Text;
    createdAt : Common.Timestamp;
  };

  public type RatingPublic = {
    id : RatingId;
    noteId : Common.NoteId;
    raterId : Common.UserId;
    score : Nat;
    review : Text;
    createdAt : Common.Timestamp;
  };

  public type CreateRatingInput = {
    noteId : Common.NoteId;
    score : Nat;
    review : Text;
  };
};
