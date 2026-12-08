#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

vector<vector<int>> threeSum(vector<int> nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> result;
    int n = nums.size();
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) {
            continue;                           // skip a repeated first value
        }
        int left = i + 1, right = n - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                result.push_back({nums[i], nums[left], nums[right]});
                left++;
                right--;
                while (left < right && nums[left] == nums[left - 1]) {
                    left++;                     // skip repeated second value
                }
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }
    return result;
}

void printTriplets(const vector<vector<int>> &t) {
    if (t.empty()) {
        cout << "  (none)" << endl;
    }
    for (int i = 0; i < (int)t.size(); i++) {
        cout << "  [" << t[i][0] << ", " << t[i][1] << ", " << t[i][2] << "]" << endl;
    }
}

int main() {
    vector<int> a = {-1, 0, 1, 2, -1, -4};
    vector<int> b = {0, 0, 0, 0};
    vector<int> c = {1, 2, -2, -1};

    cout << "a:" << endl;
    printTriplets(threeSum(a));
    cout << "b:" << endl;
    printTriplets(threeSum(b));
    cout << "c:" << endl;
    printTriplets(threeSum(c));
    return 0;
}
