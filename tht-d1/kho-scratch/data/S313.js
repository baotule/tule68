makeLesson("S313", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Điểm",
        0
      ],
      [
        "size",
        65
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Điểm",
        0
      ],
      [
        "size",
        65
      ],
      [
        "until",
        [
          "not",
          [
            "pressed"
          ]
        ],
        [
          [
            "add",
            "Điểm",
            1
          ],
          [
            "grow",
            5
          ],
          [
            "wait",
            0.25
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Điểm"
          ],
          5
        ],
        [
          [
            "set",
            "Điểm",
            0
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Điểm"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        5,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Điểm"
        ],
        5
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Điểm": 3,
    "thirdSize": 80
  },
  "hint": "Ngưỡng khác:Đổi số nấc tối đa thành 4.",
  "positions": [
    [
      -135,
      -65
    ],
    [
      135,
      80
    ],
    [
      0,
      -25
    ],
    [
      0,
      -25
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    28,
    65,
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
    "guide": "Giữ chuột trực tiếp trên Bóng; bóng lớn dần trong vòng báo. Mỗi nấc giữ là 1 điểm, cách nhau 0,25 giây. Thả khi Điểm từ 1 đến 5 để giữ điểm; quá 5 thì mất điểm. Vòng báo và biến Điểm báo thời gian. Cờ xanh bắt đầu lại.",
    "call": "Điểm bằng thời gian giữ hợp lệ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": 0,
              "y": -25,
              "actor": 2,
              "until": {
                "Điểm": 3
              }
            }
          },
          {
            "delay": 0.35
          }
        ],
        "expect": {
          "Điểm": 3,
          "thirdSize": 80
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": 0,
              "y": -25,
              "actor": 2,
              "until": {
                "Điểm": 1
              }
            }
          },
          {
            "delay": 0.35
          }
        ],
        "expect": {
          "Điểm": 1,
          "thirdSize": 70
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": 0,
              "y": -25,
              "actor": 2,
              "until": {
                "Điểm": 6
              }
            }
          },
          {
            "delay": 0.35
          }
        ],
        "expect": {
          "Điểm": 0,
          "thirdSize": 95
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
          "Điểm": 0,
          "thirdSize": 65
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                130,
                -75
              ],
              [
                145,
                -75
              ],
              [
                155,
                -75
              ]
            ]
          }
        ],
        "expect": {
          "Điểm": 0
        }
      }
    ]
  }
});
