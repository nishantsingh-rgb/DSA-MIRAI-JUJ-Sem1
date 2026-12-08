#include <iostream>
#include <vector>
using namespace std;

int singleNumber(const vector<int> &nums) {
    int result = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        result = result ^ nums[i];              // pairs cancel: x ^ x = 0
    }
    return result;
}

int main() {
    vector<int> a = {2, 2, 1};
    vector<int> b = {4, 1, 2, 1, 2};
    vector<int> c = {7, -3, 7};
    cout << "Single in {2, 2, 1}       = " << singleNumber(a) << endl;
    cout << "Single in {4, 1, 2, 1, 2} = " << singleNumber(b) << endl;
    cout << "Single in {7, -3, 7}      = " << singleNumber(c) << endl;
    return 0;
}
