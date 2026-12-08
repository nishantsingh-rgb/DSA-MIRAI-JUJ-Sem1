#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxArea(const vector<int> &height) {
    int left = 0, right = height.size() - 1;
    int best = 0;
    while (left < right) {
        int h = min(height[left], height[right]);
        best = max(best, h * (right - left));
        if (height[left] < height[right]) {
            left++;                     // move the shorter wall
        } else {
            right--;
        }
    }
    return best;
}

int main() {
    vector<int> a = {1, 8, 6, 2, 5, 4, 8, 3, 7};
    vector<int> b = {1, 1};
    vector<int> c = {4, 3, 2, 1, 4};

    cout << "Max water a: " << maxArea(a) << endl;
    cout << "Max water b: " << maxArea(b) << endl;
    cout << "Max water c: " << maxArea(c) << endl;
    return 0;
}
