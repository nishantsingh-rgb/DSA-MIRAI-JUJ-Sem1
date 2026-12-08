#include <iostream>
#include <vector>
using namespace std;

int longestOnes(const vector<int> &nums, int k) {
    int left = 0, zeros = 0, best = 0;
    for (int right = 0; right < (int)nums.size(); right++) {
        if (nums[right] == 0) {
            zeros++;                        // one more zero to flip
        }
        while (zeros > k) {                 // too many flips: shrink
            if (nums[left] == 0) {
                zeros--;
            }
            left++;
        }
        int len = right - left + 1;
        if (len > best) {
            best = len;
        }
    }
    return best;
}

int main() {
    vector<int> nums = {1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0};
    cout << "nums = {1,1,1,0,0,0,1,1,1,1,0}, k = 2 -> " << longestOnes(nums, 2) << endl;

    vector<int> nums2 = {0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1};
    cout << "nums = {0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1}, k = 3 -> " << longestOnes(nums2, 3) << endl;

    vector<int> nums3 = {0, 0, 0};
    cout << "nums = {0,0,0}, k = 0 -> " << longestOnes(nums3, 0) << endl;
    return 0;
}
