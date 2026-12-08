#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int countOnes(int x) {
    int count = 0;
    while (x > 0) {
        count += x & 1;                                 // look at the last bit
        x >>= 1;
    }
    return count;
}

vector<int> sortByBits(vector<int> arr) {
    sort(arr.begin(), arr.end());                       // equal bit counts stay in value order
    vector<vector<int>> buckets(32);                    // bucket[b] = numbers with b ones
    for (int x : arr) {
        buckets[countOnes(x)].push_back(x);
    }
    vector<int> result;
    for (int b = 0; b < 32; b++) {
        for (int x : buckets[b]) {
            result.push_back(x);
        }
    }
    return result;
}

void test(const vector<int> &arr) {
    vector<int> res = sortByBits(arr);
    for (int x : res) {
        cout << x << "(" << countOnes(x) << ") ";
    }
    cout << endl;
}

int main() {
    test({0, 1, 2, 3, 4, 5, 6, 7, 8});
    test({1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1});
    test({10, 100, 1000, 10000});
    return 0;
}
