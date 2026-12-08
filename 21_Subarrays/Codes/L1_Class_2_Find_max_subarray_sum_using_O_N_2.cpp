#include <iostream>
#include <vector>
#include <climits>
using namespace std;

int maxSubarraySum(const vector<int> &arr, int &bestStart, int &bestEnd) {
    int n = arr.size();
    int best = INT_MIN;
    for (int start = 0; start < n; start++) {
        int sum = 0;                                    // reset for every new start
        for (int end = start; end < n; end++) {
            sum += arr[end];                            // extend by one element: O(1)
            if (sum > best) {
                best = sum;
                bestStart = start;
                bestEnd = end;
            }
        }
    }
    return best;
}

void test(const vector<int> &arr) {
    int s = 0, e = 0;
    int best = maxSubarraySum(arr, s, e);
    cout << "Array: ";
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
    cout << "  Max sum = " << best << " from index " << s << " to " << e << endl;
}

int main() {
    test({-2, 1, -3, 4, -1, 2, 1, -5, 4});
    test({5, 4, -1, 7, 8});
    test({-3, -1, -2});                                 // all negative: answer is the largest single element
    return 0;
}
