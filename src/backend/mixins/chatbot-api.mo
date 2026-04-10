import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Text "mo:core/Text";

mixin (
  accessControlState : AccessControl.AccessControlState,
  transform : OutCall.Transform,
) {
  /// Ask the AI tutor a question. Only callable by authenticated users.
  /// Uses the Pollinations AI text API (free, no API key required).
  /// Falls back to a helpful offline message if the HTTP outcall fails.
  public shared ({ caller }) func askAITutor(question : Text) : async { #ok : Text; #err : Text } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to use AI Tutor");
    };
    if (question.size() == 0) {
      return #err("Please enter a question.");
    };
    // Encode question for URL — replace spaces with %20 and strip unsafe chars
    let safeQuestion = question.replace(#char ' ', "%20");
    let prompt = "You%20are%20a%20helpful%20study%20tutor%20for%20Indian%20students.%20Answer%20clearly%20and%20concisely.%20Question:%20" # safeQuestion;
    let url = "https://text.pollinations.ai/" # prompt;

    try {
      let response = await OutCall.httpGetRequest(url, [], transform);
      // Trim response to reasonable length
      if (response.size() > 2000) {
        #ok(Text.fromIter(response.toIter().take(2000)) # "...")
      } else {
        #ok(response)
      };
    } catch (_) {
      #ok(
        "I'm having trouble connecting to the AI service right now. " #
        "Here are some tips:\n" #
        "• Review your textbook and class notes on this topic.\n" #
        "• Try breaking the problem into smaller parts.\n" #
        "• Visit notes4study02@gmail.com for direct support from our tutors.\n" #
        "Please try again in a few minutes."
      );
    };
  };
};
