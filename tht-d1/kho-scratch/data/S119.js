makeLesson("S119", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Rơi",
        0
      ],
      [
        "set",
        "Chạm",
        0
      ],
      [
        "say",
        "Chờ"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        0,
        100
      ],
      [
        "hide"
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
            "Rơi"
          ],
          0
        ],
        [
          [
            "send",
            "Mưa"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Mưa"
      ],
      [
        "set",
        "Rơi",
        1
      ],
      [
        "show"
      ],
      [
        "go",
        0,
        100
      ],
      [
        "glide",
        1,
        0,
        -65
      ],
      [
        "add",
        "Chạm",
        1
      ],
      [
        "send",
        "Gợn"
      ],
      [
        "hide"
      ],
      [
        "set",
        "Rơi",
        0
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      1,
      [
        "receive",
        "Gợn"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        "Gợn nước"
      ]
    ],
    [
      0,
      [
        "receive",
        "Gợn"
      ],
      [
        "say",
        [
          "join",
          "Đã chạm ",
          [
            "var",
            "Chạm"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Rơi",
    "Chạm"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        5
      ],
      "kind": "variable",
      "wrong": [
        "glide",
        1,
        0,
        -25
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chạm": 1,
    "Rơi": 0,
    "thirdY": -65,
    "thirdVisible": 0,
    "otherWear": 2
  },
  "hint": "Giọt chậm:Đổi 1 giây thành 1,5 giây.",
  "positions": [
    [
      -120,
      -80
    ],
    [
      120,
      40
    ],
    [
      0,
      100
    ],
    [
      0,
      110
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    30,
    38,
    45
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Mây: giọt nước rơi xuống mặt ao y=-65. Nốt nhạc chỉ đổi thành tín hiệu Gợn nước và Cá báo khi giọt đã tới mặt ao. Không cần âm thanh. Bấm khi giọt đang rơi không sinh thêm lượt.",
    "call": "Gợn nước lan đúng lúc nghe tiếng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 1.4
          }
        ],
        "expect": {
          "Chạm": 1,
          "Rơi": 0,
          "thirdY": -65,
          "thirdVisible": 0,
          "otherWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          }
        ],
        "expect": {
          "Chạm": 0,
          "Rơi": 0,
          "thirdVisible": 0,
          "otherWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.2
          }
        ],
        "expect": {
          "Chạm": 0,
          "Rơi": 1,
          "thirdVisible": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 1.4
          },
          {
            "actor": 3
          },
          {
            "delay": 1.4
          }
        ],
        "expect": {
          "Chạm": 2,
          "Rơi": 0,
          "thirdY": -65
        }
      }
    ]
  }
});
