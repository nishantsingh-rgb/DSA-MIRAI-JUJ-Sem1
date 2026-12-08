#include <iostream>
#include <vector>
using namespace std;

// Sorted-then-rotated means at most ONE "drop" (arr[i] > arr[i+1]),
// counting the wrap-around pair (last, first) too.
bool check(const vector<int> &nums) {
    int n = nums.size();
    int drops = 0;
    for (int i = 0; i < n; i++) {
        if (nums[i] > nums[(i + 1) % n]) {  // compare with next, wrapping
            drops++;
        }
    }
    return drops <= 1;
}

void test(const vector<int> &nums) {
    for (int x : nums) {
        cout << x << " ";
    }
    cout << "-> " << (check(nums) ? "true" : "false") << endl;
}

int main() {
    test({3, 4, 5, 1, 2});
    test({2, 1, 3, 4});
    test({1, 2, 3});
    test({1, 1, 1});
    return 0;
}
