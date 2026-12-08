#include <iostream>
#include <vector>
#include <algorithm>
#include <cstdlib>
using namespace std;

int threeSumClosest(vector<int> nums, int target) {
    sort(nums.begin(), nums.end());
    int n = nums.size();
    int best = nums[0] + nums[1] + nums[2];
    for (int i = 0; i < n - 2; i++) {
        int left = i + 1, right = n - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (abs(sum - target) < abs(best - target)) {
                best = sum;                     // closer than before
            }
            if (sum == target) {
                return sum;                     // cannot get closer
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
    }
    return best;
}

int main() {
    vector<int> a = {-1, 2, 1, -4};
    vector<int> b = {0, 0, 0};
    vector<int> c = {1, 1, 1, 0};

    cout << "a, target 1:    " << threeSumClosest(a, 1) << endl;
    cout << "b, target 1:    " << threeSumClosest(b, 1) << endl;
    cout << "c, target -100: " << threeSumClosest(c, -100) << endl;
    return 0;
}
