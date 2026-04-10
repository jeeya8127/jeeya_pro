import Common "common";

module {
  public type FlagReport = {
    id : Common.FlagReportId;
    noteId : Common.NoteId;
    reporterId : Common.UserId;
    reason : Text;
    createdAt : Common.Timestamp;
    var resolved : Bool;
  };

  // Shared (API) version — no var fields
  public type FlagReportPublic = {
    id : Common.FlagReportId;
    noteId : Common.NoteId;
    reporterId : Common.UserId;
    reason : Text;
    createdAt : Common.Timestamp;
    resolved : Bool;
  };

  public type FlagNoteInput = {
    noteId : Common.NoteId;
    reason : Text;
  };
};
