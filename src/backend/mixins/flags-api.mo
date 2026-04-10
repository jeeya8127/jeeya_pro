import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import FlagTypes "../types/flags";
import FlagsLib "../lib/flags";

mixin (
  accessControlState : AccessControl.AccessControlState,
  flagsState : FlagsLib.State,
) {
  // Submit a flag report on a note (any authenticated user)
  public shared ({ caller }) func flagNote(input : FlagTypes.FlagNoteInput) : async FlagTypes.FlagReportPublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to report a note");
    };
    FlagsLib.flagNote(flagsState, caller, input);
  };

  // Alias: report a flag (same as flagNote)
  public shared ({ caller }) func reportFlag(input : FlagTypes.FlagNoteInput) : async FlagTypes.FlagReportPublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to report a note");
    };
    FlagsLib.flagNote(flagsState, caller, input);
  };

  // Alias: submit a flag report (same as flagNote)
  public shared ({ caller }) func submitFlagReport(input : FlagTypes.FlagNoteInput) : async FlagTypes.FlagReportPublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to submit a flag report");
    };
    FlagsLib.flagNote(flagsState, caller, input);
  };

  // Admin-only: list all unresolved flag reports
  public query ({ caller }) func getFlagReports() : async [FlagTypes.FlagReportPublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view flag reports");
    };
    FlagsLib.getFlaggedNotes(flagsState);
  };

  // Admin-only: resolve (approve or reject) a flag report
  public shared ({ caller }) func resolveFlag(flagId : Common.FlagReportId, approve : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can resolve flag reports");
    };
    FlagsLib.resolveFlag(flagsState, flagId, approve);
  };

  // Admin-only: alias for resolveFlag
  public shared ({ caller }) func resolveFlagReport(flagId : Common.FlagReportId, approve : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can resolve flag reports");
    };
    FlagsLib.resolveFlag(flagsState, flagId, approve);
  };
};
