makeLesson("S316", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -110,
        10
      ]
    ],
    [
      2,
      [
        "click"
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
            "goMouse",
            "_mouse_"
          ]
        ]
      ],
      [
        "either",
        [
          "<",
          [
            "distance",
            "Hòm"
          ],
          25
        ],
        [
          [
            "go",
            110,
            10
          ],
          [
            "send",
            "Đúng"
          ]
        ],
        [
          [
            "go",
            -110,
            10
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đúng"
      ],
      [
        "tell",
        "Đã gửi",
        1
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
        3,
        1
      ],
      "kind": "variable",
      "wrong": [
        "<",
        [
          "distance",
          "Hòm"
        ],
        8
      ]
    }
  ],
  "count": 1,
  "tests": {
    "thirdX": 110,
    "thirdY": 10,
    "say": "Đã gửi"
  },
  "hint": "Khe khác:Đặt tâm hòm tại x=150 và sửa vị trí lá thư.",
  "positions": [
    [
      -175,
      -110
    ],
    [
      170,
      -100
    ],
    [
      -110,
      10
    ],
    [
      110,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    22,
    50,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Lá thư tới khe hòm có tâm (110,10). Khi thả, khoảng cách từ tâm thư tới khe nhỏ hơn 25 là đúng. Chim sẻ mang xác nhận. Thả lệch thì thư trở về chỗ cũ.",
    "call": "Chim mang dấu xác nhận về",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -110,
                10
              ],
              [
                0,
                10
              ],
              [
                88,
                10
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "thirdX": 110,
          "thirdY": 10,
          "say": "Đã gửi"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -110,
                10
              ],
              [
                0,
                10
              ],
              [
                110,
                50
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "thirdX": -110,
          "thirdY": 10
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -110,
                10
              ],
              [
                40,
                10
              ],
              [
                85,
                10
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "thirdX": -110
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -110,
                10
              ],
              [
                40,
                10
              ],
              [
                86,
                10
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "thirdX": 110
        }
      }
    ]
  }
});
