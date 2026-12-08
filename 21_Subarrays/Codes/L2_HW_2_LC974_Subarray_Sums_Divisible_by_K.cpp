#include <iostream>
#include <vector>
using namespace std;

int subarraysDivByK(const vector<int> &nums, int k) {
    vector<int> remCount(k, 0);                         // remainder -> how many prefixes had it
    remCount[0] = 1;                                    // empty prefix
    int prefix = 0, count = 0;
    for (int x : nums) {
        prefix += x;
        int rem = ((prefix % k) + k) % k;               // keep the remainder non-negative
        count += remCount[rem];                         // same remainder = divisible difference
        remCount[rem]++;
    }
    return count;
}

int main() {
    vector<int> a = {4, 5, 0, -2, -3, 1};
    cout << "{4, 5, 0, -2, -3, 1}, k = 5 -> " << subarraysDivByK(a, 5) << endl;

    vector<int> b = {5};
    cout << "{5}, k = 9 -> " << subarraysDivByK(b, 9) << endl;

    vector<int> c = {2, -2, 2, -4};
    cout << "{2, -2, 2, -4}, k = 6 -> " << subarraysDivByK(c, 6) << endl;
    return 0;
}
