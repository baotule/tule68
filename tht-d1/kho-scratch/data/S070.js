makeLesson("S070", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "back",
        "Ngày"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "together",
            "Chuyện"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Chuyện"
      ],
      [
        "back",
        "Đêm"
      ],
      [
        "send",
        "Kể"
      ],
      [
        "back",
        "Ngày"
      ],
      [
        "send",
        "Khép"
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Kể"
      ],
      [
        "say",
        "Đêm có trăng sáng."
      ],
      [
        "wait",
        1.2
      ],
      [
        "say",
        ""
      ]
    ],
    [
      1,
      [
        "receive",
        "Khép"
      ],
      [
        "say",
        "Bình minh rồi!"
      ],
      [
        "wait",
        0.7
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      2,
      [
        "receive",
        "Kể"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "receive",
        "Khép"
      ],
      [
        "wear",
        "Hai"
      ]
    ]
  ],
  "vars": [
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        4
      ],
      "kind": "variable",
      "wrong": [
        "back",
        "Đêm"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "back": 1,
    "thirdWear": 2,
    "Bận": 0
  },
  "hint": "Kể dài:Đổi thời gian kể thành 2 giây và kiểm sách.",
  "positions": [
    [
      -140,
      -45
    ],
    [
      145,
      -45
    ],
    [
      0,
      -95
    ],
    [
      0,
      90
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    70,
    55
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm cửa trăng: trời tối, Cú kể câu chuyện, Chim kể tiếp, rồi trời sáng và sách khép. Bấm lại giữa lúc kể không mở lượt mới. Bấm cửa trăng lần nữa khi bình minh để thử lại.",
    "call": "Khép sách đúng lúc bình minh",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "back": 1,
          "thirdWear": 2,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.25
          }
        ],
        "expect": {
          "back": 2,
          "thirdWear": 1,
          "Bận": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.25
          },
          {
            "actor": 3
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "back": 1,
          "thirdWear": 2
        }
      }
    ]
  }
});
