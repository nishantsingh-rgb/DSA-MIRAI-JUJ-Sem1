#include <iostream>
#include <vector>
using namespace std;

int sumOfUnique(const vector<int> &nums) {
    int count[101] = {0};               // LC: 1 <= nums[i] <= 100
    for (int x : nums) {
        count[x]++;
    }
    int sum = 0;
    for (int v = 1; v <= 100; v++) {
        if (count[v] == 1) {            // appears exactly once
            sum += v;
        }
    }
    return sum;
}

int main() {
    vector<int> a = {1, 2, 3, 2};
    vector<int> b = {1, 1, 1, 1, 1};
    vector<int> c = {1, 2, 3, 4, 5};

    cout << "Sum of unique in a: " << sumOfUnique(a) << endl;
    cout << "Sum of unique in b: " << sumOfUnique(b) << endl;
    cout << "Sum of unique in c: " << sumOfUnique(c) << endl;
    return 0;
}
