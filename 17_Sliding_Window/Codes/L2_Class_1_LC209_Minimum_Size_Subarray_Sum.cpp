#include <iostream>
#include <vector>
#include <climits>
using namespace std;

int minSubArrayLen(int target, const vector<int> &nums) {
    int left = 0, sum = 0;
    int best = INT_MAX;
    for (int right = 0; right < (int)nums.size(); right++) {
        sum += nums[right];                 // expand: take nums[right]
        while (sum >= target) {             // valid: try to shrink
            int len = right - left + 1;
            if (len < best) {
                best = len;
            }
            sum -= nums[left];
            left++;
        }
    }
    if (best == INT_MAX) {
        return 0;                           // no window reached target
    }
    return best;
}

int main() {
    vector<int> nums = {2, 3, 1, 2, 4, 3};
    cout << "target = 7, nums = {2, 3, 1, 2, 4, 3} -> " << minSubArrayLen(7, nums) << endl;

    vector<int> nums2 = {1, 4, 4};
    cout << "target = 4, nums = {1, 4, 4} -> " << minSubArrayLen(4, nums2) << endl;

    vector<int> nums3 = {1, 1, 1, 1, 1, 1, 1, 1};
    cout << "target = 11, nums = {1, 1, 1, 1, 1, 1, 1, 1} -> " << minSubArrayLen(11, nums3) << endl;
    return 0;
}
