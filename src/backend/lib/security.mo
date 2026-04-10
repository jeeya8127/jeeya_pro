import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  // Rate limit window: 60 seconds in nanoseconds
  let WINDOW_NS : Int = 60_000_000_000;
  // Maximum allowed calls per window per principal per operation
  let MAX_CALLS_PER_WINDOW : Nat = 100;

  // Per-principal call tracking entry
  public type RateEntry = {
    var callCount : Nat;
    var windowStart : Int;
  };

  // State — one map per tracked operation key
  public type State = {
    rateLimits : Map.Map<Principal, RateEntry>;
  };

  public func initState() : State {
    { rateLimits = Map.empty<Principal, RateEntry>() };
  };

  // Returns true if the caller is within rate limits, false if exceeded.
  // Increments the counter on each call. Resets window when expired.
  public func checkRateLimit(state : State, caller : Principal) : Bool {
    let now = Time.now();
    switch (state.rateLimits.get(caller)) {
      case null {
        // First call — create entry
        let entry : RateEntry = { var callCount = 1; var windowStart = now };
        state.rateLimits.add(caller, entry);
        true;
      };
      case (?entry) {
        if (now - entry.windowStart > WINDOW_NS) {
          // Window expired — reset
          entry.windowStart := now;
          entry.callCount := 1;
          true;
        } else if (entry.callCount >= MAX_CALLS_PER_WINDOW) {
          false; // rate limit exceeded
        } else {
          entry.callCount += 1;
          true;
        };
      };
    };
  };

  // Checks that the caller is not the anonymous principal.
  // Returns false if anonymous.
  public func isAuthenticated(caller : Principal) : Bool {
    not caller.isAnonymous();
  };
};
