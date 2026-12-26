makeLesson("S092", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      2,
      [
        "receive",
        "Xóa"
      ],
      [
        "set",
        "Người",
        ""
      ],
      [
        "set",
        "Báo",
        "Chọn tên"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "say",
        ""
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          "và",
          [
            "<",
            [
              "length",
              "Dãy"
            ],
            2
          ],
          [
            "not",
            [
              "contains",
              "Mai mang sách",
              "Dãy"
            ]
          ]
        ],
        [
          [
            "push",
            "Mai mang sách",
            "Dãy"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Người"
              ],
              ""
            ],
            [
              [
                "set",
                "Người",
                "Mai"
              ]
            ],
            [
              [
                "set",
                "Người",
                "Mơ hồ"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "if",
        [
          "và",
          [
            "<",
            [
              "length",
              "Dãy"
            ],
            2
          ],
          [
            "not",
            [
              "contains",
              "Nam mang bút",
              "Dãy"
            ]
          ]
        ],
        [
          [
            "push",
            "Nam mang bút",
            "Dãy"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Người"
              ],
              ""
            ],
            [
              [
                "set",
                "Người",
                "Nam"
              ]
            ],
            [
              [
                "set",
                "Người",
                "Mơ hồ"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      5,
      [
        "click"
      ],
      [
        "either",
        [
          "hoặc",
          [
            "=",
            [
              "var",
              "Người"
            ],
            "Mai"
          ],
          [
            "=",
            [
              "var",
              "Người"
            ],
            "Nam"
          ]
        ],
        [
          [
            "if",
            [
              "not",
              [
                "contains",
                "Bạn ấy giúp lớp",
                "Dãy"
              ]
            ],
            [
              [
                "push",
                "Bạn ấy giúp lớp",
                "Dãy"
              ],
              [
                "set",
                "Báo",
                [
                  "join",
                  "Bạn ấy = ",
                  [
                    "var",
                    "Người"
                  ]
                ]
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Thiếu hoặc mơ hồ"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "và",
          [
            "=",
            [
              "length",
              "Dãy"
            ],
            2
          ],
          [
            "hoặc",
            [
              "=",
              [
                "var",
                "Người"
              ],
              "Mai"
            ],
            [
              "=",
              [
                "var",
                "Người"
              ],
              "Nam"
            ]
          ]
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "say",
            [
              "join",
              "Đọc: ",
              [
                "var",
                "Người"
              ]
            ]
          ]
        ],
        [
          [
            "say",
            "Hãy sắp lại câu"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "say",
        "Tên đứng trước đại từ."
      ]
    ]
  ],
  "vars": [
    "Người",
    "Báo"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        5,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "hoặc",
        [
          "=",
          [
            "var",
            "Người"
          ],
          ""
        ],
        [
          "=",
          [
            "var",
            "Người"
          ],
          "Nam"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Người": "",
    "Báo": "Thiếu hoặc mơ hồ",
    "list": "",
    "thirdWear": 1,
    "say": "Hãy sắp lại câu"
  },
  "hint": "Thêm câu:Viết câu mới có đại từ em, quy định người được nhắc trước.",
  "positions": [
    [
      -175,
      -80
    ],
    [
      170,
      -80
    ],
    [
      0,
      -110
    ],
    [
      -130,
      65
    ],
    [
      0,
      65
    ],
    [
      130,
      65
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    70,
    95,
    95,
    95
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba thẻ: Mai mang sách, Nam mang bút, Bạn ấy giúp lớp. Bấm thẻ đầu hoặc thứ hai để nhắc tên; chỉ được đặt câu Bạn ấy sau khi nhắc đúng một người. Lá thư đọc lời nhắn hoàn chỉnh. Nếu nhắc cả hai tên thì đại từ mơ hồ, phải xóa bằng Bạn nhỏ và thử lại.",
    "call": "Đọc trọn lời nhắn đúng người",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 5
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Người": "",
          "Báo": "Thiếu hoặc mơ hồ",
          "list": "",
          "thirdWear": 1,
          "say": "Hãy sắp lại câu"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 5
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Người": "Mai",
          "Báo": "Bạn ấy = Mai",
          "list": "Mai mang sách,Bạn ấy giúp lớp",
          "thirdWear": 2,
          "say": "Đọc: Mai"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 5
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Người": "Nam",
          "Báo": "Bạn ấy = Nam",
          "list": "Nam mang bút,Bạn ấy giúp lớp",
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 5
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Người": "Mơ hồ",
          "Báo": "Thiếu hoặc mơ hồ",
          "list": "Mai mang sách,Nam mang bút",
          "thirdWear": 1
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      150,
      130,
      180,
      80
    ]
  },
  "printCompact": true
});
