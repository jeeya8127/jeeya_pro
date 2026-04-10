import Array "mo:core/Array";
import Time "mo:core/Time";
import WalletTypes "../types/wallet";
import AdminTypes "../types/admin";
import EarningsTypes "../types/earnings";

module {
  // Returns number of nanoseconds since Unix epoch as Int (same unit as Time.now())
  // Computes Monday-based ISO week boundaries for a given timestamp (nanoseconds)
  // Returns (weekStart, weekEnd) as Int nanoseconds
  func weekBoundaries(tsNs : Int) : (Int, Int) {
    let msPerDay : Int = 86_400_000;
    let nsPerMs : Int = 1_000_000;
    let nsPerDay = msPerDay * nsPerMs;
    let nsPerWeek = nsPerDay * 7;
    // Days since Unix epoch (Monday 1970-01-05 is day 4, which is a Monday)
    // 1970-01-01 was a Thursday (day of week 4 in 0=Mon system)
    // We want Monday as start. Offset: 1970-01-01 Thursday → we subtract 3 days to get to Monday
    let dayIndex = tsNs / nsPerDay;
    // day of week: 0=Mon ... 6=Sun  (Thursday Jan 1 1970 = day 3)
    let dayOfWeek = ((dayIndex + 3) % 7 + 7) % 7; // +7 to handle negatives
    let weekStart = (dayIndex - dayOfWeek) * nsPerDay;
    let weekEnd = weekStart + nsPerWeek - 1;
    (weekStart, weekEnd);
  };

  func weekLabel(weekStart : Int) : Text {
    // Approximate date label as "YYYY-WNN" using day count
    let nsPerDay : Int = 86_400_000 * 1_000_000;
    let dayNum = weekStart / nsPerDay;
    // Approximate year
    let approxYear = (dayNum / 365) + 1970;
    // Approximate week within year
    let dayOfYear = dayNum % 365;
    let weekNum = dayOfYear / 7 + 1;
    "W" # weekNum.toText() # "-" # approxYear.toText();
  };

  public func getSellerEarningsTrend(
    sellerId : Principal,
    numWeeks : Nat,
    transactions : [WalletTypes.WalletTransaction],
  ) : EarningsTypes.EarningsTrend {
    let now = Time.now();
    let nsPerWeek : Int = 86_400_000 * 1_000_000 * 7;

    // Build week buckets: index 0 = oldest week, index numWeeks-1 = current week
    let (currentWeekStart, _) = weekBoundaries(now);
    let periods = Array.tabulate(
      numWeeks,
      func(i : Nat) : EarningsTypes.EarningsPeriod {
        let weekOffset : Int = (numWeeks : Int) - 1 - (i : Int);
        let wStart = currentWeekStart - weekOffset * nsPerWeek;
        let wEnd = wStart + nsPerWeek - 1;
        // Sum #Earning transactions for this seller in this week
        let weekAmount = transactions.foldLeft(
          0,
          func(acc : Nat, tx : WalletTypes.WalletTransaction) : Nat {
            if (
              tx.userId == sellerId and
              tx.txType == #Earning and
              tx.timestamp >= wStart and
              tx.timestamp <= wEnd
            ) {
              acc + tx.amount;
            } else {
              acc;
            };
          },
        );
        {
          weekStart = wStart;
          weekEnd = wEnd;
          amount = weekAmount;
          periodLabel = weekLabel(wStart);
        };
      },
    );

    let totalEarned = periods.foldLeft(0, func(acc : Nat, p : EarningsTypes.EarningsPeriod) : Nat { acc + p.amount });
    { periods; totalEarned };
  };

  public func getPlatformEarningsTrend(
    numWeeks : Nat,
    commissionRecords : [AdminTypes.CommissionRecord],
  ) : EarningsTypes.EarningsTrend {
    let now = Time.now();
    let nsPerWeek : Int = 86_400_000 * 1_000_000 * 7;

    let (currentWeekStart, _) = weekBoundaries(now);
    let periods = Array.tabulate(
      numWeeks,
      func(i : Nat) : EarningsTypes.EarningsPeriod {
        let weekOffset : Int = (numWeeks : Int) - 1 - (i : Int);
        let wStart = currentWeekStart - weekOffset * nsPerWeek;
        let wEnd = wStart + nsPerWeek - 1;
        // Sum commission amounts for records in this week
        let weekAmount = commissionRecords.foldLeft(
          0,
          func(acc : Nat, rec : AdminTypes.CommissionRecord) : Nat {
            if (rec.recordedAt >= wStart and rec.recordedAt <= wEnd) {
              acc + rec.commissionAmount;
            } else {
              acc;
            };
          },
        );
        {
          weekStart = wStart;
          weekEnd = wEnd;
          amount = weekAmount;
          periodLabel = weekLabel(wStart);
        };
      },
    );

    let totalEarned = periods.foldLeft(0, func(acc : Nat, p : EarningsTypes.EarningsPeriod) : Nat { acc + p.amount });
    { periods; totalEarned };
  };
};
