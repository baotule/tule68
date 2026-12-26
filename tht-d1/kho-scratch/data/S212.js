makeLesson("S212", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bạn",
        2
      ],
      [
        "set",
        "Phần",
        0
      ],
      [
        "say",
        "Chọn số bạn"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Bạn",
        [
          "+",
          2,
          [
            "mod",
            [
              "var",
              "Bạn"
            ],
            6
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Phần",
        [
          "/",
          12,
          [
            "var",
            "Bạn"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Phần ",
          [
            "var",
            "Phần"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ]
    ]
  ],
  "vars": [
    "Bạn",
    "Phần"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "/",
        12,
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bạn": 4,
    "Phần": 3,
    "say": "Phần 3"
  },
  "hint": "Chia cố định:Thay biến Bạn bằng số 2.",
  "positions": [
    [
      -90,
      15
    ],
    [
      110,
      20
    ],
    [
      0,
      -55
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    60
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Có 12 miếng bánh. Bấm Bạn đồng hành để đổi số bạn 2, 4 hoặc 6. Bấm Bánh để chia; đọc số miếng mỗi bạn nhận. Thử cả ba số bạn.",
    "call": "Hiện phần mỗi bạn được ăn",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Bạn": 4,
          "Phần": 3,
          "say": "Phần 3"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Bạn": 2,
          "Phần": 6,
          "say": "Phần 6"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Bạn": 6,
          "Phần": 2,
          "say": "Phần 2"
        }
      }
    ]
  }
});
