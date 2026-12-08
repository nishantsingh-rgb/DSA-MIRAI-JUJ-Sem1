#include <iostream>
#include <vector>
using namespace std;

int longestSubarrayWithSumK(const vector<int> &arr, int k) {
    int n = arr.size();
    int longest = 0;
    for (int start = 0; start < n; start++) {
        int sum = 0;
        for (int end = start; end < n; end++) {
            sum += arr[end];
            if (sum == k && end - start + 1 > longest) {
                longest = end - start + 1;              // length = end - start + 1
            }
        }
    }
    return longest;
}

int main() {
    vector<int> a = {10, 5, 2, 7, 1, 9};
    cout << "Array {10, 5, 2, 7, 1, 9}, k = 15 -> longest = " << longestSubarrayWithSumK(a, 15) << endl;

    vector<int> b = {-1, 2, 3, 1, -2, 2};
    cout << "Array {-1, 2, 3, 1, -2, 2}, k = 4 -> longest = " << longestSubarrayWithSumK(b, 4) << endl;

    vector<int> c = {1, 2, 3};
    cout << "Array {1, 2, 3}, k = 10 -> longest = " << longestSubarrayWithSumK(c, 10) << " (none)" << endl;
    return 0;
}
