makeLesson("S416", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Ấm",
        0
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
        "until",
        [
          "hoặc",
          [
            "not",
            [
              "pressed"
            ]
          ],
          [
            "=",
            [
              "var",
              "Ấm"
            ],
            3
          ]
        ],
        [
          [
            "add",
            "Ấm",
            1
          ],
          [
            "wait",
            0.3
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Ấm"
          ],
          3
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Ấm"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "wear",
        "Một"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ấm": 3,
    "otherWear": 2
  },
  "hint": "Trứng lớn:Thử cần 4 nhịp.",
  "positions": [
    [
      -175,
      -125
    ],
    [
      -20,
      25
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    100
  ],
  "layers": [
    3,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ chuột trên trứng. Mỗi 0,3 giây ủ thêm một nhịp; thả giữa chừng giữ số nhịp đã tích lũy. Đủ ba nhịp, chim non hiện cạnh vỏ nứt. Cờ xanh làm lại.",
    "call": "Chim non xuất hiện bên vỏ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "actor": 1,
              "x": -20,
              "y": 25,
              "until": {
                "Ấm": 3
              }
            }
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Ấm": 3,
          "otherWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "actor": 1,
              "x": -20,
              "y": 25,
              "until": {
                "Ấm": 1
              }
            }
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Ấm": 1,
          "otherWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "actor": 1,
              "x": -20,
              "y": 25,
              "until": {
                "Ấm": 1
              }
            }
          },
          {
            "delay": 0.4
          },
          {
            "hold": {
              "actor": 1,
              "x": -20,
              "y": 25,
              "until": {
                "Ấm": 3
              }
            }
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Ấm": 3,
          "otherWear": 2
        }
      }
    ]
  }
});
