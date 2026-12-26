makeLesson("S262", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "A",
        3
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "A",
        [
          "-",
          7,
          [
            "var",
            "A"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Tổng",
        [
          "+",
          [
            "var",
            "A"
          ],
          5
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Tổng"
          ],
          9
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "say",
            "Mở"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ],
          [
            "say",
            "Lệch"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "A",
    "Tổng"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Tổng"
        ],
        8
      ]
    }
  ],
  "count": 1,
  "tests": {
    "A": 4,
    "Tổng": 9,
    "wear": 2,
    "say": "Mở"
  },
  "hint": "Sai mã:Đổi 9 thành 8.",
  "positions": [
    [
      -10,
      0
    ],
    [
      90,
      40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36
  ],
  "layers": [
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số để đổi chữ số 3 hoặc 4. Bấm Ổ khóa để cộng với 5. Mã là 9; nếu tổng bằng mã, khóa đổi dáng mở. Tổng 8 thì còn thiếu 1.",
    "call": "Khóa chỉ rõ tổng còn lệch",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "A": 4,
          "Tổng": 9,
          "wear": 2,
          "say": "Mở"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "A": 3,
          "Tổng": 8,
          "wear": 1,
          "say": "Lệch"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "A": 3,
          "Tổng": 8,
          "wear": 1,
          "say": "Lệch"
        }
      }
    ]
  }
});
