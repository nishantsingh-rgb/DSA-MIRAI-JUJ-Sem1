#include <iostream>
#include <vector>
using namespace std;

// prefix[i] = sum of the first i elements, so prefix[0] = 0.
vector<int> buildPrefix(const vector<int> &nums) {
    vector<int> prefix(nums.size() + 1, 0);
    for (int i = 0; i < (int)nums.size(); i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    return prefix;
}

int sumRange(const vector<int> &prefix, int left, int right) {
    return prefix[right + 1] - prefix[left];    // O(1) per query
}

int main() {
    vector<int> nums = {-2, 0, 3, -5, 2, -1};
    vector<int> prefix = buildPrefix(nums);     // built once, O(N)

    cout << "sumRange(0, 2) = " << sumRange(prefix, 0, 2) << endl;
    cout << "sumRange(2, 5) = " << sumRange(prefix, 2, 5) << endl;
    cout << "sumRange(0, 5) = " << sumRange(prefix, 0, 5) << endl;
    return 0;
}
