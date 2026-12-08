#include <iostream>
#include <vector>
using namespace std;

int sumOddLengthSubarrays(const vector<int> &arr) {
    int n = arr.size();
    vector<int> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }
    int total = 0;
    for (int start = 0; start < n; start++) {
        for (int len = 1; start + len <= n; len += 2) {     // odd lengths only
            total += prefix[start + len] - prefix[start];   // O(1) range sum
        }
    }
    return total;
}

int main() {
    vector<int> a = {1, 4, 2, 5, 3};
    vector<int> b = {1, 2};
    vector<int> c = {10, 11, 12};

    cout << "{1, 4, 2, 5, 3} -> " << sumOddLengthSubarrays(a) << endl;
    cout << "{1, 2}          -> " << sumOddLengthSubarrays(b) << endl;
    cout << "{10, 11, 12}    -> " << sumOddLengthSubarrays(c) << endl;
    return 0;
}
