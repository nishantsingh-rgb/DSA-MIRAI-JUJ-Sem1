#include <iostream>
#include <algorithm>
#include <vector>
using namespace std;

// Kadane flipped: keep the smallest running sum instead of the largest.
int minSubArray(const vector<int> &nums) {
    int current = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        current = min(nums[i], current + nums[i]);  // extend or restart
        best = min(best, current);
    }
    return best;
}

void test(const vector<int> &nums) {
    for (int x : nums) {
        cout << x << " ";
    }
    cout << "-> min subarray sum = " << minSubArray(nums) << endl;
}

int main() {
    test({3, -4, 2, -3, -1, 7, -5});
    test({2, 6, 8, 1, 4});
    test({-1, -2, -3});
    return 0;
}
