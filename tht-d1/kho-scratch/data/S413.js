makeLesson("S413", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giờ",
        12
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "dir",
        0
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "turn",
        30
      ],
      [
        "set",
        "Giờ",
        [
          "+",
          [
            "mod",
            [
              "var",
              "Giờ"
            ],
            12
          ],
          1
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "say",
        [
          "join",
          [
            "var",
            "Giờ"
          ],
          " giờ tròn"
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "turn",
        -30
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 1,
    "thirdDir": 30,
    "say": "1 giờ tròn"
  },
  "hint": "Quay lùi:Đổi hướng xoay và công thức giờ.",
  "positions": [
    [
      -140,
      -90
    ],
    [
      145,
      -90
    ],
    [
      0,
      55
    ],
    [
      0,
      55
    ]
  ],
  "upright": false,
  "sizes": [
    32,
    32,
    75,
    100
  ],
  "layers": [
    2,
    2,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm vào kim ngắn màu xanh để xoay thêm một giờ. Kim dài cam luôn chỉ 12. Bấm Bạn nhỏ để đọc giờ tròn vừa đặt. Từ 12 xoay tiếp về 1.",
    "call": "Bạn đọc giờ tròn vừa đặt",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Giờ": 1,
          "thirdDir": 30,
          "say": "1 giờ tròn"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Giờ": 3,
          "thirdDir": 90,
          "say": "3 giờ tròn"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Giờ": 12,
          "thirdDir": 0,
          "say": "12 giờ tròn"
        }
      }
    ]
  }
});
