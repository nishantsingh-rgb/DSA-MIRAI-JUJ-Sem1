#include <iostream>
#include <vector>
using namespace std;

bool hasZeroSumSubarray(const vector<int> &arr) {
    int n = arr.size();
    for (int start = 0; start < n; start++) {
        int sum = 0;
        for (int end = start; end < n; end++) {
            sum += arr[end];
            if (sum == 0) {
                cout << "  Found: index " << start << " to " << end << endl;
                return true;                            // stop at the first one
            }
        }
    }
    return false;
}

void test(const vector<int> &arr) {
    cout << "Array: ";
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
    if (hasZeroSumSubarray(arr)) {
        cout << "  Yes" << endl;
    } else {
        cout << "  No" << endl;
    }
}

int main() {
    test({4, 2, -3, 1, 6});                             // 2 + (-3) + 1 = 0
    test({4, 2, 0, 1, 6});                              // a single 0 is a subarray too
    test({-3, 2, 3, 1, 6});
    return 0;
}
