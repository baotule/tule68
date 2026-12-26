makeLesson("S013", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        0,
        0
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Đổi"
      ]
    ],
    [
      2,
      [
        "receive",
        "Đổi"
      ],
      [
        "x",
        [
          "×",
          -1,
          [
            "pos"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        100,
        0
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Bay"
      ]
    ],
    [
      0,
      [
        "receive",
        "Bay"
      ],
      [
        "toward",
        "Hoa"
      ],
      [
        "glideTo",
        0.4,
        "Hoa"
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        5,
        2
      ],
      "kind": "variable",
      "wrong": [
        "dir",
        -90
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 100,
    "y": 0,
    "dir": 90
  },
  "hint": "Đổi đích:Thay vị trí hoa từ 100 thành 80 rồi kiểm Ong có tới không.",
  "positions": [
    [
      0,
      0
    ],
    [
      0,
      -115
    ],
    [
      100,
      0
    ]
  ],
  "upright": false,
  "sizes": [
    24,
    32,
    100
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
    "guide": "Hoa ở bên phải. Bấm Hoa để Ong quay đúng hướng rồi tiến đến hoa. Bấm Bướm để chuyển hoa qua phía đối diện, rồi chọn Hoa lần nữa. Cờ xanh bắt đầu lại.",
    "call": "Ong đậu theo hướng vừa chọn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "x": 100,
          "y": 0,
          "dir": 90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "x": -100,
          "y": 0,
          "dir": -90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.7
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "x": -100,
          "dir": -90
        }
      }
    ]
  }
});
