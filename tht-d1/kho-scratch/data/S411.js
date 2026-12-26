makeLesson("S411", {
  "scripts": [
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
      0,
      [
        "flag"
      ],
      [
        "go",
        -40,
        -50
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
                -40,
                [
                  "my"
                ]
              ]
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "height"
              ],
              0
            ],
            [
              [
                "send",
                "Nắng"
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
        "Nắng"
      ],
      [
        "wear",
        "Hai"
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
        1,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "height"
        ],
        100
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -40,
    "y": 40,
    "startX": -40,
    "otherWear": 2
  },
  "hint": "Mốc quá cao:Đổi mốc 0 thành 100.",
  "positions": [
    [
      -40,
      -50
    ],
    [
      60,
      -10
    ],
    [
      0,
      0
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
    "guide": "Giữ mặt trời kéo dọc. Khi lên qua đường chân trời, mầm đổi sang dáng hướng về nắng và giữ dáng đến khi bấm cờ xanh. Nếu chưa vượt mốc, mầm vẫn ở dáng ban đầu.",
    "call": "Hiện khoảnh khắc bắt đầu ngày",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            -40,
            -50
          ],
          [
            -40,
            10
          ],
          [
            -40,
            40
          ]
        ],
        "expect": {
          "x": -40,
          "y": 40,
          "startX": -40,
          "otherWear": 2
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -40,
            -50
          ],
          [
            -40,
            -30
          ],
          [
            -40,
            -20
          ]
        ],
        "expect": {
          "x": -40,
          "y": -20,
          "startX": -40,
          "otherWear": 1
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -40,
            -50
          ],
          [
            -40,
            40
          ],
          [
            -40,
            -20
          ]
        ],
        "expect": {
          "x": -40,
          "y": -20,
          "startX": -40,
          "otherWear": 2
        }
      }
    ]
  }
});
