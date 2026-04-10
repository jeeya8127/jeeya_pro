import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import NoteTypes "../types/notes";
import FlagTypes "../types/flags";

module {
  public type State = {
    notes : Map.Map<Common.NoteId, NoteTypes.Note>;
    flags : Map.Map<Common.FlagReportId, FlagTypes.FlagReport>;
    var nextFlagId : Nat;
  };

  public func toPublic(flag : FlagTypes.FlagReport) : FlagTypes.FlagReportPublic {
    {
      id = flag.id;
      noteId = flag.noteId;
      reporterId = flag.reporterId;
      reason = flag.reason;
      createdAt = flag.createdAt;
      resolved = flag.resolved;
    };
  };

  public func flagNote(state : State, reporterId : Common.UserId, input : FlagTypes.FlagNoteInput) : FlagTypes.FlagReportPublic {
    let id = state.nextFlagId;
    state.nextFlagId += 1;
    let report : FlagTypes.FlagReport = {
      id;
      noteId = input.noteId;
      reporterId;
      reason = input.reason;
      createdAt = Time.now();
      var resolved = false;
    };
    state.flags.add(id, report);

    // Mark the note as flagged
    switch (state.notes.get(input.noteId)) {
      case (null) {};
      case (?note) { note.flagged := true };
    };

    toPublic(report);
  };

  public func getFlaggedNotes(state : State) : [FlagTypes.FlagReportPublic] {
    state.flags.values().filter(func(flag) {
      not flag.resolved
    }).map<FlagTypes.FlagReport, FlagTypes.FlagReportPublic>(toPublic).toArray();
  };

  public func resolveFlag(state : State, flagId : Common.FlagReportId, approve : Bool) : () {
    switch (state.flags.get(flagId)) {
      case (null) Runtime.trap("Flag report not found");
      case (?flag) {
        flag.resolved := true;
        // If approved (flag is valid), keep note flagged; if rejected, un-flag the note
        if (not approve) {
          switch (state.notes.get(flag.noteId)) {
            case (null) {};
            case (?note) { note.flagged := false };
          };
        };
      };
    };
  };
};
