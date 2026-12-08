#include <iostream>
#include <vector>
using namespace std;

vector<int> productExceptSelf(const vector<int> &nums) {
    int n = nums.size();
    vector<int> answer(n, 1);
    int left = 1;
    for (int i = 0; i < n; i++) {
        answer[i] = left;                               // product of everything before i
        left *= nums[i];
    }
    int right = 1;
    for (int i = n - 1; i >= 0; i--) {
        answer[i] *= right;                             // times product of everything after i
        right *= nums[i];
    }
    return answer;
}

void test(const vector<int> &nums) {
    vector<int> ans = productExceptSelf(nums);
    cout << "Input:  ";
    for (int x : nums) {
        cout << x << " ";
    }
    cout << endl << "Output: ";
    for (int x : ans) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    test({1, 2, 3, 4});
    test({-1, 1, 0, -3, 3});                            // a zero, and no division needed
    return 0;
}
