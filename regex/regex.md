# Regex

A brief description of what this project does and who it's for


## Intro 1

Regex is short for Regular Expression. It helps to match, find or manage text. Start by typing OK in the Regex field to proceed to the first step and access the more detailed description..

#### Get all items

```http
  / OK /g
```

---

## What is Regular Expressions Regex? 02

- Regular Expressions are a string of characters that express a search pattern. Often abbreviated as Regex or Regexp. It is especially used to find or replace words in texts. In addition, we can test whether a text complies with the rules we set.

- For example, let's say you have a list of filenames. And you only want to find files with the pdf extension. Following typing an expression ^\w+\.pdf$ will work. The meaning of the definitions in this expression will become clearer as the steps progress.

#### readme.md
#### document.pdf
#### image.png
#### music.mp4
#### manual.pdf

```http
  / ^\w+\.pdf$ /gm
```

---





## Basic Matchers 03
The character or word we want to find is written directly. It is similar to a normal search process. For example, to find the word curious in the text, type the same. 03


#### “I have no special talents. I am only passionately curious.”

#### ― Albert Einstein

```http
  / curious /gm
```

---


## Dot .: Any Character 04
The period . allows selecting any character, including special characters and spaces. Type a period . in the Regex field to proceed.


#### abcABC123 .:!?

```http
  / . /g
```

---



## Character Sets [abc] 05
If one of the characters in a word can be various characters, we write it in square brackets [] with all alternative characters. For example, to write an expression that can find all the words in the text, type the characters a, e, i, o, u adjacently within square brackets [].

#### bar ber bir bor bur

```http
  / b[aeiou]r /g
```

---


## Negated Character Sets [^abc] 06
To find all words in the text below, except for ber and bor, type e and o side by side after the caret ^ character inside square brackets [].

#### bar ber bir bor bur

```http
  / b[^eo]r /g
```

---


## Letter Range[a-z] 07
To find the letters in the specified range, the starting letter and the ending letter are written in square brackets [] with a dash between them -. It is case-sensitive. Type the expression that will select all lowercase letters between e and o, including themselves.


#### abcdefghijklmnopqrstuvwxyz

```http
  / [e-o] /g
```

---


## Number Range[0-9] 08
To find the numbers in the specified range, the starting number and the ending number are written in square brackets [] with a dash - between them. Write an expression that will select all numbers between 3 and 6, including themselves.

#### 0123456789

```http
  / [3-6] /g
```

---

## Pratice 09

## Practice: Basic Matcher 10
Write the expression that will select the words of in the text.

#### “Every man takes the limits of his own field of vision for the limits of the world.”
#### ― Arthur Schopenhauer

#### 0123456789

```http
  / of /g
```

---

## Practice: Any Character 11
Type the expression to select individual letters, numbers, spaces, and special characters in the text. The expression you type must match any character.

#### az AZ 09 _- = !? ., :;


```http
  / . /g
```

---


## Practice: Character Sets 12
Write the phrase that matches each word in the text. The only characters that change are the initials of the words.

#### beer deer feer


```http
  / [bdf]eer /g
```

---


## Practice: Negated Character Sets 13
Write down the expression that will match anything other than the words beor and beur in the text. Do this using the negated character set.

#### bear beor beer beur


```http
  / be[^ou]r /g
```

---

## Practice: Letter Range 14
Write the expression that will select the letters from g to k in the text.
g and k letters should also be included in this range.

#### abcdefghijklmnopqrstuvwxyz


```http
  / [g-k] /g
```

---

## Practice: Number Range 15
Type an expression to select numbers from 2 to 7 in the text.
2 and 7 should also be included in this range.

#### 0123456789


```http
  / [2-7] /g
```

---

## Pratice completed 16

---

## Repetitions 17
Some special characters are used to specify how many times a character will be repeated in the text. These special characters are the plus +, the asterisk *, and the question mark ?.

#### 0123456789


```http
  / [2-7] /g
```

---

## Asterisk * 18
We put an asterisk * after a character to indicate that the character may either not match at all or can match many times. For example, indicate that the letter e should never occur in the text, or it can occur once or more side by side.

#### br ber beer


```http
  / be*r /g
```

---

## Plus Sign + 19
To indicate that a character can occur one or more times, we put a plus sign + after a character. For example, indicate that the letter e can occur one or more times in the text.


#### br ber beer


```http
  / be+r /g
```

---


## Question Mark ? 20
To indicate that a character is optional, we put a ? question mark after a character. For example, indicate that the following letter u is optional.


#### color, colour


```http
  / colou?r /g
```

---

## Curly Braces - 1 21
To express a certain number of occurrences of a character, at the end we write curly braces {n} along with how many times we want it to occur. For example, indicate that the following letter e can occur only 2 times in a row.

#### ber beer beeer beeeer


```http
  / be{2}r /g
```

---

## Curly Braces - 2 22
To express at least a certain number of occurrences of a character, immediately after the character we write at least how many times we want it to occur in a row followed by a comma , and wrapped inside curly braces {n, }. For example, indicate that the following letter e can occur at least 3 times in a row.

#### ber beer beeer beeeer


```http
  / be{3,}r /g
```

---

## Curly Braces - 3 23
To express the occurrence of a character in a certain number range, we write curly braces {x,y} for the inclusive interval. For example, indicate that the following letter e can only occur between 1 and 3 times in a row.

#### ber beer beeer beeeer


```http
  / be{1,3}r /g
```

---

---

## Pratice 24

---

## Practice: Asterisk * 25
Use the asterisk * to write the expression that will select each word, suitable for the absence of the letter e in the text and the presence of one or more.

#### dp dep deep


```http
  / dp*p /g
```

---

## Practice: Plus Sign + 26
Write the expression using the plus sign + to select words in which the letter e occurs one or more times in the text.

#### dp dep deep


```http
  / de+p /g
```

---

## Practice: Question Mark ? 27
Write the expression indicating that the letter n is optional in the text, using the question mark ?. Thus, both the words a and an can be selected.

#### a, an


```http
  / an? /g
```

---

## Practice: Curly Braces - 1 28
Write the expression using curly braces {} that will find texts containing 4 numbers side by side. Remember that the range [0-9] will match a single digit.

#### Release 10/9/2021


```http
  / [0-9]{4} /g
```

---

## Practice: Curly Braces - 2 29
Write the expression using curly braces {} that will find texts containing at least 2 numbers side by side.

#### Release 10/9/2021


```http
  / [0-9]{2,0} /g
```

---

## Practice: Curly Braces - 3 30
Write the expression using curly braces {} that will find texts containing at least 1 and at most 4 numbers side by side.

#### Release 10/9/2021


```http
  / [0-9]{1,4} /g
```

---

## Pratice completed 31

---

## Parentheses ( ): Grouping 32
We can group an expression and use these groups to reference or enforce some rules. To group an expression, we enclose () in parentheses. For now just group haa below.

#### ha-ha,haa-haa


```http
  / (haa) /g
```

---

## Referencing a Group 33
Below, we have two groups: (ha) and (haa). When we want to reference these groups later in the pattern, we use \1 for the first group and \2 for the second group. For example, in the pattern (ha)-\1,(haa)-\2, the - is outside the groups, and \1 refers to ha while \2 refers to haa. Type \2 at the end of the expression to refer to the second group.

#### ha-ha,haa-haa


```http
  / (haa)-\1,(haa)-\2 /g
```

---

## Parentheses (?: ): Non-capturing Grouping 34
You can group an expression and ensure that it is not captured by references. For example, below are two groups. However, the first group reference we denote with \1 actually indicates the second group, as the first is a non-capturing group.


#### ha-ha,haa-haa


```http
  / (?:haa)-ha,(haa)-\1 /g
```

---

## Pipe Character | 35
It allows to specify that an expression can be in different expressions. Thus, all possible statements are written separated by the pipe sign |. This differs from charset [abc], charsets operate at the character level. Alternatives are at the expression level. For example, the following expression would select both cat and rat. Add another pipe sign | to the end of the expression and type dog so that all words are selected.

#### cat rat dog


```http
  / (c|r)at|dog /g
```

---

## Escape Character \ 36
There are special characters that we use when writing regex. { } [ ] / \ + * . $^ | ? Before we can select these characters themselves, we need to use an escape character \. For example, to select the dot . and asterisk * characters in the text, let's add an escape character \ before it.

#### (*) Asterisk.


```http
  / (\*|\.) /g
```

---

## Caret Sign ^: Selecting by Line Start 37
We were using [0-9] to find numbers. To find only numbers at the beginning of a line, prefix this expression with the ^ sign.

#### Basic Omellette Recipe

#### 1. 3 eggs, beaten
#### 2. 1 tsp sunflower oil
#### 3. 1 tsp butter

```http
  / ^[0-9] /g
```

---

## Dollar Sign $: Selecting by End of Line 38

Let's use the $ sign after the html value to find the html texts only at the end of the line.

#### https://domain.com/what-is-html.html
#### https://otherdomain.com/html-elements
#### https://website.com/html5-features.html

```http
  / html$ /gm
```

---

## Word Character \w: Letter, Number and Underscore 38

The expression \w is used to find letters, numbers and underscore characters. Let's use the expression \w to find word characters in the text.

#### abcABC123 _.:!?

```http
  / \w /g
```

---

## Except Word Character \W 39

The expression \W is used to find characters other than letters, numbers, and underscores.

#### abcABC123 _.:!?

```http
  / \W /g
```

---

## Except Word Character \W 40

The expression \W is used to find characters other than letters, numbers, and underscores.

#### abcABC123 _.:!?

```http
  / \W /g
```

---

## Number Character \d 41

\d is used to find only number characters.

#### abcABC123 _.:!?

```http
  / \d /g
```

---

## Except Number Character \D 42

\D is used to find non-numeric characters.

#### abcABC123 _.:!?

```http
  / \D /g
```

---

## Space Character \s 43

\s is used to find only space characters.

#### abcABC123 _.:!?

```http
  / \s /g
```

---

## Except Space Character \S 44

\S is used to find non-space characters.

#### abcABC123 .:!?

```http
  / \S /g
```

---

## Lookarounds 45

If we want the phrase we're writing to come before or after another phrase, we need to "lookaround". Take the next step to learn how to "lookaround".

---


---

## Positive Lookahead: (?=) 46

For example, we want to select the hour value in the text. Therefore, to select only the numerical values that have PM after them, we need to write the positive look-ahead expression (?=) after our expression. Include PM after the = sign inside the parentheses.

#### Date: 4 Aug 3PM

```http
  / \d+(?=PM) /g
```

---

## Negative Lookahead: (?!) 47

For example, we want to select numbers other than the hour value in the text. Therefore, we need to write the negative look-ahead (?!) expression after our expression to select only the numerical values that do not have PM after them. Include PM after the ! sign inside the parentheses.

#### Date: 4 Aug 3PM

```http
  / \d+(?!PM) /g
```

---

## Positive Lookbehind: (?<=) 48

For example, we want to select the price value in the text. Therefore, to select only the number values that are preceded by $, we need to write the positive lookbehind expression (?<=) before our expression. Add \$ after the = sign inside the parenthesis.

#### Product Code: 1064 Price: $5

```http
  / (?<=\$)\d+ /g
```

---

## Flags 50

Flags change the output of the expression. That's why flags are also called modifiers. Flags determine whether the typed expression treats text as separate lines, is case sensitive, or finds all matches. Continue to the next step to learn the flags.

---

## Global Flag 51

The global flag causes the expression to select all matches. If not used it will only select the first match. Now enable the global flag to be able to select all matches.

#### domain.com, test.com, site.com

```http
  / \w+\.com /g
```

---

## Multiline Flag 52

Regex sees all text as one line. But we use the multiline flag to handle each line separately. In this way, the expressions we write to identify patterns at the end of lines work separately for each line. Now enable the multiline flag to find all matches.

#### domain.com
#### test.com
#### site.com

```http
  / \w+\.com$ /gm
```

---

## Case-insensitive Flag 53

In order to remove the case-sensitivity of the expression we have written, we must activate the case-insensitive flag.

#### domain.com
#### test.com
#### site.com

```http
  / \w+\.com$ /gmi
```

---

## Greedy Matching 54

Regex does a greedy match by default. This means that the matching will be as long as possible. Check out the example below. It refers to any match that ends in r and can be any character preceded by it. But it does not stop at the first match.

#### ber beer beeer beeeer

```http
  / .*r /gmi
```

---

## Lazy Matching 55

Lazy matching, unlike greedy matching, stops at the first matching. For example, in the example below, add a ? after * to find the first match that ends with the letter r and is preceded by any character. It means that this match will stop at the first letter r.

#### ber beer beeer beeeer

```http
  / .*?r /g
```
---


---
## Congratulations, you have completed all the steps!
---
