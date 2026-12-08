#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// Kadane: O(N) time, O(1) space (the brute force from Lesson 1 was O(N^2))
int maxSubArray(const vector<int> &nums) {
    int current = nums[0];                              // best sum ending at this index
    int best = nums[0];                                 // best sum seen anywhere
    for (int i = 1; i < (int)nums.size(); i++) {
        current = max(nums[i], current + nums[i]);      // extend, or start fresh here
        best = max(best, current);
    }
    return best;
}

int main() {
    vector<int> a = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << "{-2, 1, -3, 4, -1, 2, 1, -5, 4} -> " << maxSubArray(a) << endl;

    vector<int> b = {5, 4, -1, 7, 8};
    cout << "{5, 4, -1, 7, 8} -> " << maxSubArray(b) << endl;

    vector<int> c = {-3, -1, -2};
    cout << "{-3, -1, -2} -> " << maxSubArray(c) << endl;
    return 0;
}
