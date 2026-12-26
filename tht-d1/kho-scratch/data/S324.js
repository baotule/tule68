makeLesson("S324", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -170,
        0
      ],
      [
        "set",
        "Chạm",
        0
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "hoặc",
              [
                "<",
                [
                  "distance",
                  "Mây"
                ],
                45
              ],
              [
                "<",
                [
                  "distance",
                  "Mây dưới"
                ],
                45
              ]
            ],
            [
              [
                "set",
                "Chạm",
                1
              ],
              [
                "reset"
              ]
            ]
          ],
          [
            "set",
            "Bay",
            [
              "round",
              [
                "timer"
              ]
            ]
          ]
        ]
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
        "loop",
        [
          [
            "go",
            -60,
            60
          ],
          [
            "glide",
            2,
            60,
            60
          ]
        ]
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "go",
            60,
            -60
          ],
          [
            "glide",
            2,
            -60,
            -60
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chạm",
    "Bay"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        0,
        4,
        1,
        0,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "distance",
          "Mây"
        ],
        45
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chạm": 0,
    "x": 150,
    "y": 0
  },
  "hint": "Đường bay:Đổi độ cao mây và thử tìm khe giữa.",
  "positions": [
    [
      -170,
      0
    ],
    [
      160,
      -110
    ],
    [
      -60,
      60
    ],
    [
      60,
      -60
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    25,
    65,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ kéo Chim sẻ qua khoảng giữa hai đám mây. Mây trên trôi sang phải, mây dưới trôi sang trái rồi quay về đầu. Nếu vào gần tâm mây dưới 45 bước, lượt bay bị đánh dấu chạm. Bay hiển thị số giây liên tiếp không chạm, làm tròn; chạm đặt lại đồng hồ về 0. Cờ xanh bắt đầu lại.",
    "call": "Hiện thời gian bay không chạm mây",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -170,
                0
              ],
              [
                -100,
                0
              ],
              [
                0,
                0
              ],
              [
                150,
                0
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Chạm": 0,
          "x": 150,
          "y": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -170,
                0
              ],
              [
                -50,
                0
              ],
              [
                0,
                60
              ],
              [
                0,
                60
              ],
              [
                0,
                60
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 2.4
          }
        ],
        "expect": {
          "Chạm": 1,
          "x": 0,
          "y": 60
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -170,
                0
              ],
              [
                -50,
                0
              ],
              [
                0,
                -60
              ],
              [
                0,
                -60
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 2.4
          }
        ],
        "expect": {
          "Chạm": 1,
          "x": 0,
          "y": -60
        }
      }
    ]
  }
});
