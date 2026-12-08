#include <iostream>
#include <vector>
using namespace std;

double findMaxAverage(const vector<int> &nums, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; i++) {
        windowSum += nums[i];
    }
    int bestSum = windowSum;
    for (int i = k; i < (int)nums.size(); i++) {
        windowSum += nums[i] - nums[i - k];     // slide the window one step
        if (windowSum > bestSum) {
            bestSum = windowSum;
        }
    }
    return (double)bestSum / k;                 // divide only once, at the end
}

int main() {
    vector<int> nums = {1, 12, -5, -6, 50, 3};
    cout << "nums = {1, 12, -5, -6, 50, 3}, k = 4" << endl;
    cout << "Maximum average = " << findMaxAverage(nums, 4) << endl;

    vector<int> nums2 = {5};
    cout << "nums = {5}, k = 1" << endl;
    cout << "Maximum average = " << findMaxAverage(nums2, 1) << endl;

    vector<int> nums3 = {-1, -2, -3, -4};
    cout << "nums = {-1, -2, -3, -4}, k = 2" << endl;
    cout << "Maximum average = " << findMaxAverage(nums3, 2) << endl;
    return 0;
}
