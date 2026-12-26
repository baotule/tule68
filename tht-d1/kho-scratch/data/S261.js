makeLesson("S261", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -30,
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
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "either",
            [
              "<",
              [
                "distance",
                "Đèn"
              ],
              25
            ],
            [
              [
                "show"
              ]
            ],
            [
              [
                "hide"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "bugs": [
    {
      "path": [
        2,
        2,
        1,
        0,
        1
      ],
      "kind": "variable",
      "wrong": [
        "<",
        [
          "distance",
          "Đèn"
        ],
        5
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 10,
    "y": 40,
    "startX": -30,
    "otherVisible": 1
  },
  "hint": "Thu nhỏ bán kính:Đổi bán kính từ 25 thành 5.",
  "positions": [
    [
      -30,
      40
    ],
    [
      20,
      40
    ],
    [
      20,
      40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    150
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
    "guide": "Giữ và kéo Đèn tới Bạn nhỏ. Bạn nhỏ chỉ hiện khi đèn cách tâm bạn dưới 25; kéo xa thì bạn ẩn. Cờ xanh đặt lại đèn ngoài vùng.",
    "call": "Viền sáng đổi khi bạn đi vào",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            -30,
            40
          ],
          [
            -10,
            40
          ],
          [
            10,
            40
          ]
        ],
        "expect": {
          "x": 10,
          "y": 40,
          "startX": -30,
          "otherVisible": 1
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -30,
            40
          ],
          [
            0,
            40
          ],
          [
            20,
            40
          ]
        ],
        "expect": {
          "x": 20,
          "y": 40,
          "startX": -30,
          "otherVisible": 1
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -30,
            40
          ],
          [
            10,
            40
          ],
          [
            50,
            40
          ]
        ],
        "expect": {
          "x": 50,
          "y": 40,
          "startX": -30,
          "otherVisible": 0
        }
      }
    ]
  }
});
