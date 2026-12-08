#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// Sorting approach: O(N log N)
int longestConsecutive(vector<int> nums) {
    if (nums.empty()) {
        return 0;
    }
    sort(nums.begin(), nums.end());
    int best = 1, run = 1;
    for (int i = 1; i < (int)nums.size(); i++) {
        if (nums[i] == nums[i - 1]) {
            continue;                                   // duplicate: neither breaks nor extends
        } else if (nums[i] == nums[i - 1] + 1) {
            run++;                                      // next number in the chain
        } else {
            run = 1;                                    // gap: start a new chain
        }
        best = max(best, run);
    }
    return best;
}

int main() {
    vector<int> a = {100, 4, 200, 1, 3, 2};
    cout << "{100, 4, 200, 1, 3, 2} -> " << longestConsecutive(a) << endl;

    vector<int> b = {0, 3, 7, 2, 5, 8, 4, 6, 0, 1};
    cout << "{0, 3, 7, 2, 5, 8, 4, 6, 0, 1} -> " << longestConsecutive(b) << endl;

    vector<int> c = {1, 2, 2, 3};
    cout << "{1, 2, 2, 3} -> " << longestConsecutive(c) << endl;
    return 0;
}
