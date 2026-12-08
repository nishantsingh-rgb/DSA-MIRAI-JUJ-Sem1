#include <iostream>
#include <vector>
using namespace std;

int firstMissingPositive(vector<int> nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        // keep swapping nums[i] into its home index nums[i] - 1
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) {
            return i + 1;                               // first home that is not filled
        }
    }
    return n + 1;
}

int main() {
    vector<int> a = {1, 2, 0};
    cout << "{1, 2, 0} -> " << firstMissingPositive(a) << endl;

    vector<int> b = {3, 4, -1, 1};
    cout << "{3, 4, -1, 1} -> " << firstMissingPositive(b) << endl;

    vector<int> c = {7, 8, 9, 11, 12};
    cout << "{7, 8, 9, 11, 12} -> " << firstMissingPositive(c) << endl;
    return 0;
}
