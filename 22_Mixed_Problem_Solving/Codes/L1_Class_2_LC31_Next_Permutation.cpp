#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void nextPermutation(vector<int> &nums) {
    int n = nums.size();
    int i = n - 2;
    while (i >= 0 && nums[i] >= nums[i + 1]) {
        i--;                                            // find the first dip from the right
    }
    if (i >= 0) {
        int j = n - 1;
        while (nums[j] <= nums[i]) {
            j--;                                        // smallest value on the right that is bigger
        }
        swap(nums[i], nums[j]);
    }
    reverse(nums.begin() + i + 1, nums.end());          // make the tail as small as possible
}

void test(vector<int> nums) {
    for (int x : nums) {
        cout << x << " ";
    }
    nextPermutation(nums);
    cout << "-> ";
    for (int x : nums) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    test({1, 2, 3});
    test({3, 2, 1});                                    // last permutation wraps to the first
    test({1, 1, 5});
    test({1, 3, 5, 4, 2});
    return 0;
}
