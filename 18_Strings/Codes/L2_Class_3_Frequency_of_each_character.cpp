#include <iostream>
#include <string>
#include <vector>
using namespace std;

void printFrequencies(const string &s) {
    vector<int> count(26, 0);
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] >= 'a' && s[i] <= 'z') {
            count[s[i] - 'a']++;            // 'a' -> 0, 'b' -> 1, ...
        }
    }
    for (int c = 0; c < 26; c++) {
        if (count[c] > 0) {                 // print only letters that appear
            cout << "  " << (char)('a' + c) << ": " << count[c] << endl;
        }
    }
}

int main() {
    cout << "\"programming\"" << endl;
    printFrequencies("programming");
    cout << "\"hello world\"" << endl;
    printFrequencies("hello world");
    return 0;
}
