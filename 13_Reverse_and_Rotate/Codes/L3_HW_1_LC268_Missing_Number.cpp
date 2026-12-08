#include <iostream>
#include <vector>
using namespace std;

// Numbers 0..n with exactly one missing: expected sum minus actual sum.
int missingNumber(const vector<int> &nums) {
    int n = nums.size();
    int expected = n * (n + 1) / 2;     // 0 + 1 + ... + n
    int actual = 0;
    for (int x : nums) {
        actual += x;
    }
    return expected - actual;
}

int main() {
    vector<int> a = {3, 0, 1};
    vector<int> b = {9, 6, 4, 2, 3, 5, 7, 0, 1};
    vector<int> c = {0, 1};

    cout << "{3, 0, 1}                   -> missing " << missingNumber(a) << endl;
    cout << "{9, 6, 4, 2, 3, 5, 7, 0, 1} -> missing " << missingNumber(b) << endl;
    cout << "{0, 1}                      -> missing " << missingNumber(c) << endl;
    return 0;
}
