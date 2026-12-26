makeLesson("S012", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -80,
        40
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        80,
        40
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "pressed"
            ],
            [
              [
                "go",
                [
                  "mx"
                ],
                40
              ],
              [
                "send",
                "Đối"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đối"
      ],
      [
        "go",
        [
          "-",
          0,
          [
            "mx"
          ]
        ],
        40
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "+",
        0,
        [
          "mx"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -20,
    "y": 40,
    "other": 20,
    "otherY": 40,
    "startX": -80
  },
  "hint": "Sai phía:Bướm không đổi dấu tọa độ x.",
  "positions": [
    [
      -80,
      40
    ],
    [
      80,
      40
    ],
    [
      0,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    70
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
    "guide": "Kéo Chim sẻ ngang theo chuột. Bướm tự đi sang phía đối diện trục x=0; giữ chung độ cao y=40. Thả tay để cả hai giữ chỗ. Cờ xanh đưa hai bạn về vị trí ban đầu.",
    "call": "Hai cánh khép tại trục giữa",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            -80,
            40
          ],
          [
            -50,
            40
          ],
          [
            -20,
            40
          ]
        ],
        "expect": {
          "x": -20,
          "y": 40,
          "other": 20,
          "otherY": 40,
          "startX": -80
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -80,
            40
          ],
          [
            -30,
            40
          ],
          [
            -50,
            40
          ]
        ],
        "expect": {
          "x": -50,
          "y": 40,
          "other": 50,
          "otherY": 40,
          "startX": -80
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -80,
            40
          ],
          [
            -20,
            40
          ],
          [
            30,
            40
          ]
        ],
        "expect": {
          "x": 30,
          "y": 40,
          "other": -30,
          "otherY": 40,
          "startX": -80
        }
      }
    ]
  }
});
