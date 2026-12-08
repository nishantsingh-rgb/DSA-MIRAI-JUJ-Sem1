#include <iostream>
#include <vector>
using namespace std;

vector<int> twoSum(const vector<int> &numbers, int target) {
    int left = 0, right = numbers.size() - 1;
    while (left < right) {
        int sum = numbers[left] + numbers[right];
        if (sum == target) {
            return {left + 1, right + 1};   // LC wants 1-based indices
        } else if (sum < target) {
            left++;                         // need a bigger sum
        } else {
            right--;                        // need a smaller sum
        }
    }
    return {-1, -1};
}

int main() {
    vector<int> a = {2, 7, 11, 15};
    vector<int> b = {2, 3, 4};
    vector<int> c = {-1, 0};

    vector<int> r = twoSum(a, 9);
    cout << "target 9  -> [" << r[0] << ", " << r[1] << "]" << endl;
    r = twoSum(b, 6);
    cout << "target 6  -> [" << r[0] << ", " << r[1] << "]" << endl;
    r = twoSum(c, -1);
    cout << "target -1 -> [" << r[0] << ", " << r[1] << "]" << endl;
    return 0;
}
