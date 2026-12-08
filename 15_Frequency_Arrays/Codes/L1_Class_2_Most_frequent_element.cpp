#include <iostream>
#include <vector>
using namespace std;

int mostFrequent(const vector<int> &arr) {
    int count[101] = {0};               // values are 0..100
    for (int x : arr) {
        count[x]++;
    }
    int best = 0;
    for (int v = 1; v <= 100; v++) {
        if (count[v] > count[best]) {   // strict >: ties keep the smaller value
            best = v;
        }
    }
    return best;
}

int main() {
    vector<int> a = {4, 7, 4, 2, 7, 4, 9};
    vector<int> b = {10, 20, 20, 10, 30};
    vector<int> c = {42};

    cout << "Most frequent in a: " << mostFrequent(a) << endl;
    cout << "Most frequent in b: " << mostFrequent(b) << endl;
    cout << "Most frequent in c: " << mostFrequent(c) << endl;
    return 0;
}
