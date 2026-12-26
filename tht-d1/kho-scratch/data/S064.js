makeLesson("S064", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "back",
        "Ngày"
      ],
      [
        "go",
        -120,
        35
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "glide",
        0.6,
        -120,
        -70
      ],
      [
        "back",
        "Đêm"
      ],
      [
        "send",
        "Chào"
      ]
    ],
    [
      1,
      [
        "receive",
        "Chào"
      ],
      [
        "say",
        "Chào Cá dưới biển!"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "back",
        "Ngày"
      ],
      [
        "send",
        "Lên"
      ]
    ],
    [
      0,
      [
        "receive",
        "Lên"
      ],
      [
        "go",
        -120,
        35
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3
      ],
      "kind": "variable",
      "wrong": [
        "back",
        "Ngày"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "back": 2,
    "y": -70,
    "say": "Chào Cá dưới biển!"
  },
  "hint": "Lặn sâu:Thử y=-110 rồi đưa Cá về chỗ cũ.",
  "positions": [
    [
      -120,
      35
    ],
    [
      120,
      -95
    ],
    [
      0,
      110
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Cá: cá lặn, phông đổi thành đáy biển, Rùa chào. Bấm Phao: cá trở về mặt biển. Cờ xanh bắt đầu ở trên mặt biển.",
    "call": "Rùa chào dưới nước",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "back": 2,
          "y": -70,
          "say": "Chào Cá dưới biển!"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "back": 1,
          "y": 35
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "back": 2,
          "y": -70
        }
      }
    ]
  }
});
