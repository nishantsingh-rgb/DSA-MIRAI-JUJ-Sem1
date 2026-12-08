#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxProduct(const vector<int> &nums) {
    int curMax = nums[0], curMin = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        int x = nums[i];
        if (x < 0) {
            swap(curMax, curMin);                       // a negative flips big and small
        }
        curMax = max(x, curMax * x);
        curMin = min(x, curMin * x);
        best = max(best, curMax);
    }
    return best;
}

int main() {
    vector<int> a = {2, 3, -2, 4};
    cout << "{2, 3, -2, 4} -> " << maxProduct(a) << endl;

    vector<int> b = {-2, 0, -1};
    cout << "{-2, 0, -1} -> " << maxProduct(b) << endl;

    vector<int> c = {-2, 3, -4};
    cout << "{-2, 3, -4} -> " << maxProduct(c) << " (two negatives make a positive)" << endl;
    return 0;
}
