#include <iostream>
#include <vector>
using namespace std;

// Brute force O(N^2): try every start, grow the end while the product stays below k
int numSubarrayProductLessThanK(const vector<int> &nums, int k) {
    int n = nums.size();
    int count = 0;
    for (int start = 0; start < n; start++) {
        long long product = 1;
        for (int end = start; end < n; end++) {
            product *= nums[end];
            if (product >= k) {
                break;                                  // all values are positive: it only grows
            }
            count++;
        }
    }
    return count;
}

int main() {
    vector<int> a = {10, 5, 2, 6};
    cout << "nums = {10, 5, 2, 6}, k = 100 -> " << numSubarrayProductLessThanK(a, 100) << endl;

    vector<int> b = {1, 2, 3};
    cout << "nums = {1, 2, 3}, k = 0 -> " << numSubarrayProductLessThanK(b, 0) << endl;

    vector<int> c = {1, 1, 1};
    cout << "nums = {1, 1, 1}, k = 2 -> " << numSubarrayProductLessThanK(c, 2) << endl;
    return 0;
}
