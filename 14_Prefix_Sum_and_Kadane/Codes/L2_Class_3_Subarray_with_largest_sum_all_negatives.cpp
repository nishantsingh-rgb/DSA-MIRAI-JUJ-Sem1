#include <iostream>
#include <algorithm>
#include <vector>
using namespace std;

// Wrong version: starts best at 0, so an all-negative array gives 0.
int kadaneBuggy(const vector<int> &nums) {
    int current = 0, best = 0;
    for (int x : nums) {
        current += x;
        if (current > best) {
            best = current;
        }
        if (current < 0) {
            current = 0;
        }
    }
    return best;
}

// Correct version: either extend the run or start fresh at x.
int kadane(const vector<int> &nums) {
    int current = nums[0], best = nums[0];      // start from a real element
    for (int i = 1; i < (int)nums.size(); i++) {
        current = max(nums[i], current + nums[i]);
        best = max(best, current);
    }
    return best;
}

void test(const vector<int> &nums) {
    for (int x : nums) {
        cout << x << " ";
    }
    cout << "-> buggy = " << kadaneBuggy(nums) << ", correct = " << kadane(nums) << endl;
}

int main() {
    test({-8, -3, -6, -2, -5, -4});
    test({-1});
    test({-2, 1, -3, 4, -1, 2, 1, -5, 4});
    return 0;
}
