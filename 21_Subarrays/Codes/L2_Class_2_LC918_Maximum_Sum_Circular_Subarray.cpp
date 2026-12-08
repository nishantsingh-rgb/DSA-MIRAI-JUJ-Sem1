#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxSubarraySumCircular(const vector<int> &nums) {
    int total = 0;
    int curMax = 0, bestMax = nums[0];
    int curMin = 0, bestMin = nums[0];
    for (int x : nums) {
        total += x;
        curMax = max(x, curMax + x);                    // Kadane for the largest sum
        bestMax = max(bestMax, curMax);
        curMin = min(x, curMin + x);                    // Kadane for the smallest sum
        bestMin = min(bestMin, curMin);
    }
    if (bestMax < 0) {
        return bestMax;                                 // all negative: wrap case would be empty
    }
    return max(bestMax, total - bestMin);               // normal case vs wrap-around case
}

int main() {
    vector<int> a = {1, -2, 3, -2};
    cout << "{1, -2, 3, -2} -> " << maxSubarraySumCircular(a) << endl;

    vector<int> b = {5, -3, 5};
    cout << "{5, -3, 5} -> " << maxSubarraySumCircular(b) << " (wraps around)" << endl;

    vector<int> c = {-3, -2, -3};
    cout << "{-3, -2, -3} -> " << maxSubarraySumCircular(c) << endl;
    return 0;
}
