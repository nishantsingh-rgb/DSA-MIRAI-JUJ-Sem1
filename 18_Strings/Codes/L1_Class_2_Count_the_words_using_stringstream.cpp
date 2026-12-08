#include <iostream>
#include <string>
#include <sstream>
using namespace std;

int countWords(const string &line) {
    stringstream ss(line);                  // treat the string like cin
    string word;
    int count = 0;
    while (ss >> word) {                    // >> skips any amount of spaces
        count++;
        cout << "  word " << count << ": " << word << endl;
    }
    return count;
}

int main() {
    string a = "C++ is fun to learn";
    cout << "\"" << a << "\"" << endl;
    int total = countWords(a);
    cout << "Words = " << total << endl;

    string b = "   lots    of   spaces  ";
    cout << "\"" << b << "\"" << endl;
    total = countWords(b);
    cout << "Words = " << total << endl;

    string c = "";
    cout << "\"\"" << endl;
    total = countWords(c);
    cout << "Words = " << total << endl;
    return 0;
}
