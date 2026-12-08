#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int subarraySum(const vector<int> &nums, int k) {
    unordered_map<int, int> seen;                       // prefix sum -> how many times seen
    seen[0] = 1;                                        // empty prefix, for subarrays starting at 0
    int prefix = 0, count = 0;
    for (int x : nums) {
        prefix += x;
        if (seen.count(prefix - k)) {
            count += seen[prefix - k];                  // each earlier match ends a subarray here
        }
        seen[prefix]++;
    }
    return count;
}

int main() {
    vector<int> a = {1, 1, 1};
    cout << "{1, 1, 1}, k = 2 -> " << subarraySum(a, 2) << endl;

    vector<int> b = {1, 2, 3};
    cout << "{1, 2, 3}, k = 3 -> " << subarraySum(b, 3) << endl;

    vector<int> c = {3, 4, 7, 2, -3, 1, 4, 2};
    cout << "{3, 4, 7, 2, -3, 1, 4, 2}, k = 7 -> " << subarraySum(c, 7) << endl;
    return 0;
}
