#include <iostream>
#include <vector>
using namespace std;

int majorityElement(const vector<int> &nums) {
    int count[101] = {0};               // small range: values 0..100
    int n = nums.size();
    for (int x : nums) {
        count[x]++;
        if (count[x] > n / 2) {         // more than half: found it
            return x;
        }
    }
    return -1;                          // LC guarantees this never happens
}

int main() {
    vector<int> a = {3, 2, 3};
    vector<int> b = {2, 2, 1, 1, 1, 2, 2};
    vector<int> c = {7, 7, 5, 7, 5, 7};

    cout << "Majority in a: " << majorityElement(a) << endl;
    cout << "Majority in b: " << majorityElement(b) << endl;
    cout << "Majority in c: " << majorityElement(c) << endl;
    return 0;
}
