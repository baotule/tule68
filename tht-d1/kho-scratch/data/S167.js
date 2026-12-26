makeLesson("S167", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "clear"
      ],
      [
        "down"
      ]
    ],
    [
      0,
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
          ],
          [
            "send",
            "Nét"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Nét"
      ],
      [
        "down"
      ],
      [
        "go",
        [
          "ofX",
          "x position",
          "Bút vẽ"
        ],
        [
          "+",
          [
            "ofX",
            "y position",
            "Bút vẽ"
          ],
          40
        ]
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "+",
        [
          "my"
        ],
        20
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -120,
    "y": -65,
    "other": -120,
    "otherY": -25,
    "penLength": 480
  },
  "hint": "Cặp nét xa:Điều chỉnh độ lệch thành 60.",
  "positions": [
    [
      -120,
      -65
    ],
    [
      -120,
      -25
    ],
    [
      150,
      -100
    ]
  ],
  "upright": true,
  "sizes": [
    14,
    15,
    45
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ chuột và kéo từ Bút vẽ; Bút phụ đi cùng x nhưng cao hơn 40 bước tại mọi thời điểm. Vẽ thêm từ vị trí dừng bằng cách kéo tiếp. Cờ xanh xóa nét, giữ vị trí hai bút. Chọn đường gấp khúc và đường thẳng.",
    "call": "Hai nét song song cả khi đổi hướng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -65
              ],
              [
                -80,
                -65
              ],
              [
                -40,
                -65
              ],
              [
                0,
                -65
              ],
              [
                -120,
                -65
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "x": -120,
          "y": -65,
          "other": -120,
          "otherY": -25,
          "penLength": 480
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -65
              ],
              [
                -120,
                -35
              ],
              [
                -120,
                -5
              ],
              [
                -120,
                -65
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "x": -120,
          "y": -65,
          "other": -120,
          "otherY": -25,
          "penLength": 240
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -65
              ],
              [
                -80,
                -65
              ],
              [
                -80,
                -45
              ],
              [
                -20,
                -45
              ],
              [
                -20,
                -65
              ],
              [
                -120,
                -65
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "x": -120,
          "y": -65,
          "other": -120,
          "otherY": -25,
          "penLength": 480
        }
      }
    ]
  },
  "pen": true
});
