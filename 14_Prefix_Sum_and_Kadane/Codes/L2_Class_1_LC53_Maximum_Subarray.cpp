#include <iostream>
#include <vector>
using namespace std;

int maxSubArray(const vector<int> &nums) {
    int current = 0;
    int best = nums[0];
    for (int x : nums) {
        current += x;                   // extend the current subarray
        if (current > best) {
            best = current;
        }
        if (current < 0) {
            current = 0;                // a negative prefix only hurts: drop it
        }
    }
    return best;
}

void test(const vector<int> &nums) {
    for (int x : nums) {
        cout << x << " ";
    }
    cout << "-> max subarray sum = " << maxSubArray(nums) << endl;
}

int main() {
    test({-2, 1, -3, 4, -1, 2, 1, -5, 4});
    test({1});
    test({5, 4, -1, 7, 8});
    return 0;
}
